import java.io.*;
import java.util.*;

public class Main {
    // Return for each target the fewest L to H changes, or -1.
    static int[] flipsNeeded(int[] weights, String roster, int[] targets) {
        int[] order = weights.clone();
        Arrays.sort(order);
        int heavy = 0;
        for (char c : roster.toCharArray()) if (c == 'H') heavy++;
        int[] answer = new int[targets.length];
        for (int i = 0; i < targets.length; i++) {
            int low = 0, high = order.length;
            while (low < high) {
                int mid = (low + high) / 2;
                if (order[mid] < targets[i]) low = mid + 1;
                else high = mid;
            }
            answer[i] = low == order.length ? -1 : Math.max(0, low - heavy);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] weights = new int[n];
        for (int i = 0; i < n; i++) weights[i] = in.nextInt();
        String roster = in.next();
        int[] targets = new int[q];
        for (int i = 0; i < q; i++) targets[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : flipsNeeded(weights, roster, targets)) out.append(x).append(' ');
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
