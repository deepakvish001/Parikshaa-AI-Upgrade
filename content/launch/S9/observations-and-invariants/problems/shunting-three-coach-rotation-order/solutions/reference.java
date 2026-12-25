import java.io.*;
import java.util.*;

public class Main {
    // coach[i] is the number on the i-th coach from the front. Return the smallest order.
    static int[] smallestOrder(int[] coach) {
        int n = coach.length;
        if (n < 3) return coach.clone();
        int[] order = coach.clone();
        Arrays.sort(order);
        for (int i = 1; i < n; i++) {
            if (order[i] == order[i - 1]) return order;
        }
        boolean[] seen = new boolean[n];
        int cycles = 0;
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            cycles++;
            for (int at = start; !seen[at];) {
                seen[at] = true;  // viz: walk
                at = Arrays.binarySearch(order, coach[at]);
            }
        }
        if ((n - cycles) % 2 == 1) { int t = order[n - 2]; order[n - 2] = order[n - 1]; order[n - 1] = t; }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] coach = new int[n];
        for (int i = 0; i < n; i++) coach[i] = in.nextInt();
        int[] answer = smallestOrder(coach);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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
