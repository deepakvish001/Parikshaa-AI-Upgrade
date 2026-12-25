import java.io.*;
import java.util.*;

public class Main {
    // lo and hi hold shelves 1..n at index 0..n-1. Return {winning shelves, first push}.
    static int[] trolleyGame(int[] lo, int[] hi) {
        int n = lo.length;
        int[] near = new int[2 * n + 2];
        Arrays.fill(near, n + 1);
        int wins = 0, first = -1;
        for (int i = n; i >= 1; i--) {
            int target = near[i + lo[i - 1]];
            boolean winning = target <= n && target <= i + hi[i - 1];
            near[i] = winning ? near[i + 1] : i;  // viz: shelf
            if (winning) wins++;
            if (i == 1 && winning) first = target;
        }
        return new int[] {wins, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] lo = new int[n];
        int[] hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        int[] answer = trolleyGame(lo, hi);
        System.out.println(answer[0] + " " + answer[1]);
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
