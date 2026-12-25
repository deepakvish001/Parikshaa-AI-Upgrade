import java.io.*;
import java.util.*;

public class Main {
    // visits[i] = {l, r} of token i + 1. Return the minutes for every token.
    static int[] phoneMinutes(int[][] visits) {
        int n = visits.length;
        int[] moments = new int[2 * n];
        int[][] order = new int[n][];
        for (int i = 0; i < n; i++) {
            moments[2 * i] = visits[i][0];
            moments[2 * i + 1] = visits[i][1];
            order[i] = new int[] {visits[i][0], i};
        }
        Arrays.sort(moments);
        Arrays.sort(order, (a, b) -> Integer.compare(a[0], b[0]));
        int[] held = new int[n];
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        int taken = 0;
        for (int k = 0; k + 1 < 2 * n; k++) {
            int now = moments[k];
            if (moments[k + 1] == now) continue;
            while (taken < n && order[taken][0] <= now) heap.add(order[taken++][1]);
            while (!heap.isEmpty() && visits[heap.peek()][1] <= now) heap.poll();
            if (!heap.isEmpty()) held[heap.peek()] += moments[k + 1] - now;  // viz: hold
        }
        return held;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] visits = new int[n][2];
        for (int i = 0; i < n; i++) {
            visits[i][0] = in.nextInt();
            visits[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : phoneMinutes(visits)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
